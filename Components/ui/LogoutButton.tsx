import { logout } from '@/app/(auth)/actions'
import { LogOut } from 'lucide-react'

const LogoutButton = () => {
  return (
    <form 
    className='cursor-pointer'
      action={logout}
    >
      <button type='submit'>
        <LogOut />
        Logout
      </button>
    </form>
  )
}

export default LogoutButton
