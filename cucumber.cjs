module.exports = {
    default: {
        paths: ["src/features/*.feature"],
        import: ["src/steps/*.ts", "src/support/*.ts"],
        loader: ["ts-node/esm"],
        format: ["progress"],
    },
};
