
import LoginForm from '../(authonticat)/LoginForm'
import Container from '../../components/Container'
import LoginDescription from '../(authonticat)/LoginDescription'


export default function Login() {

  return (

    <div className='bg-neutral-100 border-t border-transparent h-full pb-20 sm:pb-40'>
      <Container>
        <div className='flex flex-col mt-1 mx-3 sm:mx-0 sm:flex-row sm:gap-7 sm:h-24 p-2 sm:p-6 bg-gradient-to-tr from-[#04004b] via-[#6f1479] to-[#039a9a]'>
          <p className='text-sm sm:text-base font-semibold text-yellow-300'>
            You can use the following to login:
          </p><br />
          <div>
            <p className='text-xs sm:text-sm text-gray-400'>Email: <span className='text-sm sm:text-base text-white'>user1@gmail.com</span></p>
            <p className='text-xs sm:text-sm text-gray-400'>Password: <span className='text-sm sm:text-base text-white'>123456</span></p>
          </div><br />
          <div>
            <p className='text-xs sm:text-sm text-gray-400'>Email: <span className='text-sm sm:text-base text-white'>user2@gmail.com</span></p>
            <p className='text-xs sm:text-sm text-gray-400'>Password: <span className='text-sm sm:text-base text-white'>456789</span></p>
          </div>
        </div>
        <div className="max-w-xs sm:max-w-md w-full mx-auto bg-white p-4 sm:p-8 rounded-sm shadow-md mt-10 sm:mt-14">
          <h1 className='sm:text-2xl font-bold mb-3 sm:mb-6'>Login</h1>
          <LoginForm />
          <div className='leading-tight'>
            <p className='mt-4 text-center text-sm sm:text-sm text-green-700'>
              Don't have an account? <span className='text-blue-800 text-sm sm:text-base'>
                Register
              </span>
            </p>
            <p className='mt-1 text-center text-sm sm:text-md text-green-700'>
              Forgot your password?
            </p>
          </div>
        </div>
        <LoginDescription />
      </Container>
    </div>

  )
};
