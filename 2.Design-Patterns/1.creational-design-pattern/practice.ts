class Logger {
    private static instance: Logger;

    private constructor() {
        // Private constructor to prevent instantiation
    }

    public static getInstance(): Logger {
        if (!Logger.instance) {
            Logger.instance = new Logger();
        }
        return Logger.instance;
    }

    public log(message: string): void {
        console.log(message);
    }
}

let log1 = Logger.getInstance();
let log2 = Logger.getInstance();
log1.log('This is a singleton logger instance.');
log2.log('This is the same logger instance.');
