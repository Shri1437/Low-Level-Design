class Singleton {
    private static instance: Singleton;
    private static _value: number;

    private constructor() {
        // Private constructor to prevent instantiation
    }

    public static getInstance(): Singleton {
        if (!Singleton.instance) {
            Singleton.instance = new Singleton();
        }
        return Singleton.instance;
    }

    set setValue(value: number) {
        Singleton._value = value;
    }

    get getValue(): number {
        return Singleton._value;
    }

    public displayValue(value: number): void {
        console.log(value);
    }
}

let instance1 = Singleton.getInstance();
let instance2 = Singleton.getInstance();
instance1.displayValue(1);
instance2.displayValue(0); 
