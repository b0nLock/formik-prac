import { Formik, Form } from 'formik'
import React from 'react'
import { initialValues, schemas } from './helper'
import Input from '../input/Input'

const MyForm = () => {
  return (
    <Formik 
      initialValues={initialValues}
      validationSchema={schemas.custom}
      onSubmit={() => console.log("Успешно")}
    >
      <Form style={{padding: '10px', backgroundColor: 'gray', display: 'flex', 
        flexDirection: 'column', alignItems: 'center'}}>
        <Input
          label="Имя"
          name="firstName"
          id="firstName"
          placeholder="Введите имя"
        />
        <Input
          label="Фамилия"
          name="lastName"
          id="lastName"
          placeholder="Введите фамилию"
        />
        <Input
          label="Почта"
          name="email"
          id="email"
          placeholder="Введите почту"
        />
        <button style={{margin: "20px 0", padding: '10px 20px', 
          backgroundColor: 'blue', fontSize: '20px'}}>Отправить</button>
      </Form>
    </Formik>
  )
}

export default MyForm