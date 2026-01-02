import errorImg from './../../assets/images/error.svg'


export default function Error() {
  return (
    <div className="w-1/2 mx-auto py-7 ">
      <img src={errorImg}  alt="errorImg" className='w-full' />
    </div>
  )
}
