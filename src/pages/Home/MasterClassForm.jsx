import React from 'react'

const MasterClassForm = () => {
  return (
    <>
    <div className='flex flex-col items-center justify-center'>
      <h1 className='text-2xl font-bold'>MasterClass Form</h1>
      <p className='text-sm'>Join our MasterClass to learn how to trade in the stock market.</p>
      <form>
        <input type="text" placeholder='Name' />
        <input type="email" placeholder='Email' />
        <input type="text" placeholder='Phone' />
        <button type='submit'>Submit</button>
      </form>
      <div className='flex flex-col items-center justify-center'>
        <p>Join our Telegram Group</p>
        <a href="https://t.me/dilsetrader7" target="_blank"></a>
      </div>
    </div>
    </>
  )
}

export default MasterClassForm