export interface FormResultA {
    name: string;
    email: string;
    inn: string;
    phone: string;
}

export interface FormResultB {
    name: string;
    surname: string;
    last_name: string;
    dob: string;
    login: string;
    email: string;
}

export interface FormResult {
    requestId: string;
    classifier: "Form_A" | "Form_B";
}

export interface FormError {
    error: string;
}
