import React, { useId } from 'react'

function Input(
    {
        className="",
        label="",
        inputType="text",
        register,
        fieldName="",
        required=false,
        pattern=""
    }
) {
    const id=useId()
  return (
    <div className='p-1'>
        <label htmlFor={id} className='form-label fs-3'>
            {label}
        </label>
        <input id={id} className='form-control' type={inputType} {...register(fieldName,{required},{pattern})}/>
    </div>
  )
}

export default Input
