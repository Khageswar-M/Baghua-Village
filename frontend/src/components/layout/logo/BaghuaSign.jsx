import { useState } from "react"



// {/* Fixed spotlight at the centre */}
{/* <BaghuaSign /> */}

// {/* Top left, bigger and sharper */}
{/* <BaghuaSign x={25} y={30} size={240} softness={0.1} /> */}

{/* Follows the cursor */}
{/* <BaghuaSign followCursor brightness={1.7} /> */}

{/* Spotlight off */}
{/* <BaghuaSign spotlight={false} /> */}

const BaghuaSign = ({
    src = "/image/ILoveBaghua.webp",
    alt = "Baghua village retro reflective sign board",
    className = "w-80 md:w-96",

    // Spotlight controls
    spotlight = true,      // on or off
    x = 50,                // horizontal position, 0 to 100 (%)
    y = 50,                // vertical position, 0 to 100 (%)
    size = 180,            // diameter in px
    softness = 0.25,       // 0 = sharp edge, 1 = very soft
    brightness = 1.5,
    contrast = 1.15,
    saturation = 1.2,
    followCursor = false,  // true = spotlight follows the mouse
}) => {
    const [cursor, setCursor] = useState(null)

    const handlePointerMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        setCursor({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
        })
    }

    const pos = followCursor && cursor ? cursor : { x, y }
    const visible = spotlight && (!followCursor || cursor !== null)

    const mask = `radial-gradient(circle ${size / 2}px at ${pos.x}% ${pos.y}%, black ${(1 - softness) * 100}%, transparent 100%)`

    return (
        <div
            onPointerMove={followCursor ? handlePointerMove : undefined}
            onPointerLeave={followCursor ? () => setCursor(null) : undefined}
            className={`relative inline-block select-none overflow-hidden rounded-xl ${className}`}
        >
            <img src={src} alt={alt} className="block h-auto w-full" draggable={false} />

            {/* Brightened copy of the image, visible only inside the circle */}
            <img
                src={src}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300"
                style={{
                    opacity: visible ? 1 : 0,
                    filter: `brightness(${brightness}) contrast(${contrast}) saturate(${saturation})`,
                    maskImage: mask,
                    WebkitMaskImage: mask,
                }}
            />
        </div>
    )
}

export default BaghuaSign