export interface LoginDetails {
    Email: string;
    Password: string;
}

export interface AuthenticatedResponse{
    token: string;
}  

export interface BooksessionModal {
    studentEmail:string,
    dob:string,
    studentContact:string,
    slotTime:string,
    teacherAssigned:string,
    teacherEmail:string,
    demoDate:string,
    testScore:number,
    selectedCourses:string[]
} 

export interface StudentInfo 
{
    email:string,
    dob:string,
    contact:string,
}

export interface testInfo{
    testScore:number,
    testSubject:string
}

export interface TempTestRegister
{
    fullname:string,
    email:string,
    dob:string,
    contact:string,
    subject:string,
}

export interface UpdatePassword
{
    currentPassword: string,
    newPassword: string,
    confirmPassword: string,
}

export interface UpdateProfilePicture{
    profilePicture:string
}