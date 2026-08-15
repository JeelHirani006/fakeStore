import React from 'react'

function ProfileInfoLabel({
    title,
     value,
    className=""
}) {
    return (
        <>
            <div className={`fs-3 ${className} `} >
                <span className='fw-semibold '>{title}:</span>
                {value}
            </div>
        </>
    )
}

export default ProfileInfoLabel
