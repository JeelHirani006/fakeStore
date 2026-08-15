import React from 'react'

function ContantCard({ title = "", contant = {}, className = "" }) {
  return (
    <div >
      <div className={`p-3 `}>
        {title && <div className='fs-1'>{title}</div>}
        <div className='border border-2 rounded-2 p-4 border-info border-opacity-75'>
        {
          Object.entries(contant).map(([key, value]) => {
            return <div key={key} className={`${className} border border-secondary m-2 d-flex justify-content-start align-items-center p-2 `}>
                <div className='fs-3 me-3'>
                  {key}:
                </div>
                <div className='fs-4'>
                  {value}
                </div>
              </div>
          })
        }
        </div>
      </div>
    </div>
  )
}

export default ContantCard
