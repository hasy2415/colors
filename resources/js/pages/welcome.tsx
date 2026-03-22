import { Head } from '@inertiajs/react';
import { useState, useEffect } from 'react';

const colors = [
    'red',
    'blue',
    'green',
    'yellow',
    'purple',
    'orange',
    'pink',
    'brown',
    'gray',
    'black',
    'white',
    'cyan',
    'magenta',
    'lime',
    'maroon',
    'navy',
    'olive',
    'teal',
    'aqua',
    'fuchsia',
    'silver',
    'gold',
    'indigo',
    'violet',
    'turquoise',
    'salmon',
    'crimson',
    'coral',
    'khaki',
    'plum',
    'orchid',
    'tan',
];

export default function Welcome() {
    const [isRunning, setIsRunning] = useState(false);
    const [indices, setIndices] = useState(
        Array.from({ length: 16 }, (_, i) => (i * 2) % colors.length),
    );

    useEffect(() => {
        if (!isRunning) return;

        const interval = setInterval(() => {
            setIndices((prev) => prev.map((idx) => (idx + 1) % colors.length));
        }, 500);

        return () => clearInterval(interval);
    }, [isRunning]);

    const handleStart = () => {
        setIsRunning(true);
        // First show all colors
        setIndices(Array.from({ length: 16 }, (_, i) => i % colors.length));
        // After a delay, start cycling from staggered positions
        setTimeout(() => {
            setIndices(
                Array.from({ length: 16 }, (_, i) => (i * 2) % colors.length),
            );
        }, 3000);
    };

    const handleStop = () => {
        setIsRunning(false);
        setIndices(
            Array.from({ length: 16 }, (_, i) => (i * 2) % colors.length),
        );
    };

    return (
        <>
            <Head title="Color Cycling">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>
            <div className="flex h-screen w-screen flex-col items-center justify-center bg-gray-100 p-4">
                <div className="mb-4 flex gap-4">
                    <button
                        onClick={handleStart}
                        disabled={isRunning}
                        className="rounded-lg bg-green-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Start
                    </button>
                    <button
                        onClick={handleStop}
                        disabled={!isRunning}
                        className="rounded-lg bg-red-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Stop
                    </button>
                </div>
                <div className="max-h-screen-lg grid h-full w-full max-w-screen-lg flex-1 grid-cols-4 gap-0">
                    {Array.from({ length: 16 }, (_, i) => (
                        <div
                            key={i}
                            className="flex items-center justify-center text-lg font-bold text-white"
                            style={{ backgroundColor: colors[indices[i]] }}
                        >
                            {/* <span className="p-2 text-center">
                                {colors[indices[i]]}
                            </span> */}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
