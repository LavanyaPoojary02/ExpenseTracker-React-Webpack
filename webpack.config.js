const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
module.exports={
    mode:"development",
    entry:"./src/index.js",
    output:{
        path:path.resolve(__dirname,"dist"),
        filename:"bundle.js",
    },
    resolve: {
    extensions: [".js", ".jsx"],
},

devServer: {
    static: {
        directory: path.resolve(__dirname, "dist"),
    },
    port: 8081,
    open: true,
},
module:{
    rules:[{
    test:/\.jsx?$/,
    type: "javascript/auto",
    exclude: /node_modules/,
    use: {
    loader: "babel-loader",
    options: {
        presets: [
            "@babel/preset-env",
            "@babel/preset-react"
        ]
    }
},
    }

    ],
},
plugins:[
    new HtmlWebpackPlugin({template:"./public/index.html"}),
],
}
