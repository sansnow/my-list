"use client"

import { udpateStatus } from '@/actions/card-actions';
import { StatusType } from '@/types/media';
import { Bookmark, CheckCircle2, CirclePause, CirclePlay, CircleX } from 'lucide-react';
import { useState } from 'react'
import { toast } from 'react-toastify';

const CardStatus = ({ id, status }: { id: string, status: StatusType }) => {
    const statusIcons = {
        planned: Bookmark,
        in_progress: CirclePlay,
        completed: CheckCircle2,
        on_hold: CirclePause,
        dropped: CircleX,
    };

    const statusColors = {
        planned: "text-info",
        in_progress: "text-warning",
        completed: "text-success",
        on_hold: "text-accent",
        dropped: "text-danger",
    };

    const [currentStatus, setCurrentStatus] = useState(status);

    const StatusColor = statusColors[currentStatus];

    const allStatus: StatusType[] = ["planned", "in_progress", "completed", "on_hold", "dropped"];

    const [isOpen, setIsOpen] = useState(false);

    const StatusIcon = statusIcons[currentStatus];
    let remainingStatus = allStatus.filter((item) => item != currentStatus);

    const handleStatusClick = async (status: StatusType) => {
        const result = await udpateStatus(id, status);

        if (!result.success) {
            toast.error(result.error);
            return;
        }

        setCurrentStatus(status);
        setIsOpen(false);

        toast.success("Status updated!");
    }

    return (
        <div className="relative h-full w-1/3 z-10">
            <h2 onClick={() => setIsOpen(!isOpen)} className={`progress_div flex items-center text-sm bg-success/35 capitalize w-full p-1 px-2 rounded-md gap-1 whitespace-nowrap shrink-0 cursor-pointer hover:bg-secondary-hover active:scale-90 duration-200` + " " + StatusColor}>
                <StatusIcon className="size-4" />
                <span>{currentStatus.replace("_", " ")}</span>
            </h2>
            {isOpen && <ul className={`progress_div absolute top-full left-0 mt-1 flex flex-col items-center text-sm bg-success/35 capitalize rounded-md gap-0.5 overflow-y-auto h-20 w-full` + " " + StatusColor}>
                {remainingStatus.map((status, idx) => {
                    const ItemIcon = statusIcons[status];
                    const itemColor = statusColors[status];

                    return (
                        <li onClick={() => handleStatusClick(status)} className='hover:bg-secondary-hover p-1 px-2 active:scale-90 bg-success/35 w-full duration-200 cursor-pointer rounded-md ' key={idx}>
                            <div className={'cursor-pointer flex items-center gap-1 ' + itemColor}>
                                <ItemIcon className='size-4' />
                                <span className=''>{status}</span>
                            </div>
                        </li>
                    )
                })}
            </ul>}

        </div>
    )
}

export default CardStatus
