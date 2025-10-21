import * as Yup from "yup"

const regx = {
    name: /^[а-яА-Яa-zA-Z]{2,20}$/,
}

const firstName = Yup.string()
    .matches(regx.name, "Имя от 2 до 20 символов")
    .required("Введите имя");

const lastName = Yup.string()
    .matches(regx.name, "Фамилия от 2 до 20 символов")
    .required("Введите фамилию");

const email = Yup.string()
    .email("Некорректная почта")
    .required("Введите почту");

export const schemas = {
    custom: Yup.object().shape({
        firstName, lastName, email
    })
}


export const initialValues = {
    firstName: '',
    lastName: '',
    email: ''
}