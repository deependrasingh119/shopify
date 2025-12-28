# Setting up OAuth with Shopify

To fully implement the OAuth flow with Shopify, you need to follow these steps.

## 1. Create a Shopify App

First, you need to create a new app in the [Shopify Partners dashboard](https://partners.shopify.com/).

1.  Click on "Apps" in the sidebar.
2.  Click on the "Create app" button.
3.  Choose "Custom app".
4.  Give your app a name and an App URL. For local development, you will need to use a tool like `ngrok` to get a public URL for your local server. For now, you can use a placeholder like `http://localhost:3000`.

## 2. Get API Key and Secret

Once you have created the app, you will get an API key and an API secret key. You will need these to configure the `shopify_app` gem.

## 3. Update Initializer

Update the `config/initializers/shopify_app.rb` file with your API key and secret.

```ruby
ShopifyApp.configure do |config|
  # ...
  config.api_key = "<YOUR_API_KEY>"
  config.secret = "<YOUR_SECRET>"
  # ...
end
```

## 4. Set up ngrok

To test the OAuth flow locally, you need to expose your local server to the internet. `ngrok` is a great tool for this.

1.  [Download and install ngrok](https://ngrok.com/download).
2.  Run `ngrok http 3000` to expose your local server on port 3000.
3.  `ngrok` will give you a public URL (e.g., `https://<random_string>.ngrok.io`).

## 5. Update App URL

Go back to your app's settings in the Shopify Partners dashboard and update the following URLs:

*   **App URL**: `https://<random_string>.ngrok.io`
*   **Allowed redirection URL(s)**: `https://<random_string>.ngrok.io/auth/shopify/callback`

Now you should be able to install your app on a development store and test the OAuth flow.
