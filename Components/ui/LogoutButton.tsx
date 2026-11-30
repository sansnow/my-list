import { logout } from '@/app/(auth)/actions'
import { LogOut } from 'lucide-react'

const LogoutButton = () => {
  return (
    <form 
    className='cursor-pointer'
      action={logout}
    >
      <button type='submit' className='flex cursor-pointer rounded text-xl items-center justify-between gap-2 bg-danger p-2'>
        Logout
        <LogOut />

      </button>
    </form>
  )
}

export default LogoutButton
