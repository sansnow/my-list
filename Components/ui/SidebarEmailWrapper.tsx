import { getUserEmail } from '@/actions/userdata-actions'
import React from 'react'
import Sidebar from './Sidebar';
import { connection } from 'next/server';

const SidebarEmailWrapper = async () => {
    await connection();

    const email = await getUserEmail();

    return <Sidebar email={email}/>
}

export default SidebarEmailWrapper
