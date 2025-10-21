import { Field, ErrorMessage as Error } from 'formik'
import React from 'react'

const Input = ({id, label, name, placeholder}) => {
  return (
    <div style={{fontSize: '20px', color: 'white'}}>
        <label htmlFor={label} style={{display: 'block'}}>{label}</label>
        <Field name={name} id={id} placeholder={placeholder} />
        <Error name={name}>{(error) => 
            <span style={{display: 'block', color: 'red'}}>{error}</span>
        }</Error>
    </div>
  )
}

export default Input