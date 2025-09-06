# eShuli - UI

A platform that compute costs for different scenarios (class sizes, instructor types, equipment needs), handle budget transfers between departments, and
calculate metrics like cost-per-credit-hour or facility utilization rates.

## Setup:
Requirements:
- Node (get it [here](https://nodejs.org/en/download))

## Setup
1. Clone repo:
    ```:bash
    git clone https://github.com/irfiacre/eshuli-ui.git
    ```
2. cd into the repo:
    ```:bash
    cd eshuli-backend
    ```

3. Install dependencies:
    ```:bash
    npm install
    ```

3. Run project:
    ```:bash
    npm run build && npm start
    ```

You can find the backend [here](https://github.com/irfiacre/eshuli-backend)

## Sample Env file 
> Please note that the file is to be named .env

```:plain
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=<can be got on cloudinary>
NEXT_PUBLIC_CLOUDINARY_PRESET_NAME=<can be got on cloudinary>
CLOUDINARY_API_SECRET=<can be got on cloudinary>
CLOUDINARY_API_KEY=<can be got on cloudinary>
NEXT_PUBLIC_BACKEND_BASE_URL=<backendURL>
```
