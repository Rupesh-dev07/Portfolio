const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = {
    mode: "development", // Change to 'production' for production builds
    entry: "./index.js", // Entry point for the application
    output: {
        filename: "bundle.js", // Name of the output file
        path: path.resolve(__dirname, "dist"), // Output directory
        clean: true, // Cleans the output directory before building
    },
    resolve: {
        extensions: [".js", ".jsx"], // Allow importing .jsx files
    },
    devServer: {
        static: "./dist", // Directory to serve static files
        port: 3000, // Port for the development server
        hot: true, // Enable hot module replacement
    },
    module: {
        rules: [
            {
                test: /\.jsx?$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader",
                    options: {
                        presets: ["@babel/preset-env", "@babel/preset-react"],
                    },
                },
            },
            {
                test: /\.js$/, // Process JavaScript files
                exclude: /node_modules/, // Ignore node_modules
                use: {
                    loader: "babel-loader", // Use Babel for transpilation
                },
            },
            {
                test: /\.css$/, // Process CSS files
                use: [
                    MiniCssExtractPlugin.loader, // Extract CSS into separate files
                    "css-loader", // Resolves @import and url() in CSS
                ],
            },
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i, // Process images
                type: "asset/resource", // Output images as separate files
            },
            {
                test: /\.(woff|woff2|eot|ttf|otf)$/i, // Process font files
                type: "asset/resource", // Output fonts as separate files
            },
        ],
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "./index.html", // HTML template file
            filename: "index.html", // Output HTML file name
        }),
        new MiniCssExtractPlugin({
            filename: "[name].css", // Output CSS file name
        }),
    ],
};
