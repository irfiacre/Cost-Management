import { jwtDecode } from "jwt-decode";

export class OAuthClient<T> {
  private get redirectUrl() {
    return new URL(`${process.env.NEXT_OAUTH_REDIRECT_URL_BASE}`);
  }

  createAuthUrl(cookies: Pick<any, "set">) {
    const url = new URL(`${process.env.NEXT_IDENTITY_URL}/oauth2/authorize`);

    url.searchParams.set("response_type", "code");
    url.searchParams.set("client_id", `${process.env.NEXT_AUTH_CUSTOM_ID}`);
    url.searchParams.set("redirect_uri", this.redirectUrl.toString());
    url.searchParams.set("scope", "openid profile");

    return url.toString();
  }

  private fetchTokens(code: string) {
    return fetch(`${process.env.NEXT_IDENTITY_URL}/oauth2/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
        Authorization:
          "Basic " +
          Buffer.from(
            `${process.env.NEXT_AUTH_CUSTOM_ID}:${process.env.NEXT_AUTH_CUSTOM_SECRET}`
          ).toString("base64"),
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code: code,
        redirect_uri: this.redirectUrl.toString(),
      }),
    });
  }

  async validateToken(passedToken: string): Promise<boolean> {
    try {
      const response = await fetch(
        `${process.env.NEXT_IDENTITY_URL}/oauth2/jwks`,
        {
          method: "GET",
          headers: { Accept: "application/json" },
        }
      );
      const publicKeys = await response.json();
      const decodedHeader = jwtDecode(passedToken.toString(), { header: true });
      if (!publicKeys.keys) {
        return false;
      }
      const keyExists = publicKeys.keys.some(
        (key: { kid?: string }) => key.kid === decodedHeader.kid
      );
      return keyExists;
    } catch (error) {
      console.error(error);
      return false;
    }
  }

  async getUserAuthDetails(code: string): Promise<any> {
    const result = await this.fetchTokens(code);
    const userAuthDetails = await result.json();

    if (await this.validateToken(userAuthDetails.id_token)) {
      if (await this.validateToken(userAuthDetails.access_token)) {
        const userIdentity = jwtDecode(userAuthDetails.id_token);

        const response = await fetch(
          `${
            process.env.NEXT_IDENTITY_URL
          }/public/user?email=${userIdentity.sub?.toString()}`,
          {
            method: "GET",
          }
        );
        userAuthDetails.user = await response.json();
      }
    }

    return userAuthDetails;
  }
}
