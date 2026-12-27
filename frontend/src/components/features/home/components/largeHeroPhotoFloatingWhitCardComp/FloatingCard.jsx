
import React, { useEffect, useState } from 'react'
import { Dot, Sparkles } from 'lucide-react'

const FloatingCard = ({
    targetDate = import.meta.env.VITE_DURGA_PUJA_DATE || '2027-10-10T00:00:00+05:30'
}) => {

    const calculateRemainingTime = () => {
        const difference = new Date(targetDate).getTime() - Date.now()

        if (!Number.isFinite(difference) || difference <= 0) {
            return { days: 0, hours: 0 }
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor(
            (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        )

        return { days, hours }
    }

    const [remainingTime, setRemainingTime] = useState(calculateRemainingTime)

    useEffect(() => {
        setRemainingTime(calculateRemainingTime())

        const interval = setInterval(() => {
            setRemainingTime(calculateRemainingTime())
        }, 60 * 1000)

        return () => clearInterval(interval)
    }, [targetDate])

    return (
        <div className='
        absolute
        w-[calc(100%-1.5rem)] sm:w-[calc(100%-3rem)] max-w-5xl
        bg-on-primary -bottom-7 sm:-bottom-12 rounded-md
        flex flex-row items-center justify-between
        shadow-md shadow-black/40
        px-5 py-2 sm:py-3 md:py-4 lg:py-5
    '>

            <div className='flex flex-col items-start '>
                <p className='inline-flex md:flex-row items-center text-[8px] sm:text-sm lg:text-lg'>
                    NEXT PUJA <span><Dot className='w-4 sm:w-5 lg:w-7' /></span> MAHALAYA COUNTDOWN
                </p>

                <p className="text-xs md:text-sm lg:text-base [&>span]:font-bold [&>span]:text-base md:[&>span]:text-xl lg:[&>span]:text-2xl [&>span]:tabular-nums">
                    <span>{remainingTime.days}</span> Days&emsp;
                    <span>{remainingTime.hours}</span> Hours
                </p>
            </div>

            <div className='text-md flex flex-col lg:flex-row items-center gap-3'>
                <div
                    className="
        hidden sm:inline-flex items-center shrink-0
        gap-1 sm:gap-1.5
        bg-linear-to-r from-secondary to-secondary/30
        px-2.5 sm:px-3.5
        py-1 sm:py-1.5
        rounded-full whitespace-nowrap
        text-[10px] sm:text-xs lg:text-sm
    "
                >
                    <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4 shrink-0" />
                    <span>Golden Jubilee: 2034 (50th Durga Puja)</span>
                </div>

                <button className="bg-black text-white px-4 py-2 rounded-full cursor-pointer">
                    <p className='text-[5px] sm:text-sm lg:text-lg'>
                        Explore Puja Archive
                    </p>
                </button>
            </div>

        </div>
    )
}

export default FloatingCard
