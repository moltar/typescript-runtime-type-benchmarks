export declare const parseSafe: (data: unknown) => {
    number: number;
    negNumber: number;
    maxNumber: number;
    string: string;
    longString: string;
    boolean: boolean;
    deeplyNested: {
        foo: string;
        num: number;
        bool: boolean;
    };
};
export declare const parseStrict: (data: unknown) => {
    number: number;
    negNumber: number;
    maxNumber: number;
    string: string;
    longString: string;
    boolean: boolean;
    deeplyNested: {
        foo: string;
        num: number;
        bool: boolean;
    };
};
export declare const assertLoose: (data: unknown) => boolean;
export declare const assertStrict: (data: unknown) => boolean;
