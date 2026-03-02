import React from 'react'

interface MusicTagProps {
    tagName: string;
    onClickDelete: () => void;
    disabled?: boolean;
}

const MusicTag: React.FC<MusicTagProps> = ({ tagName, onClickDelete, disabled }) => {
    return (
        <div className="px-2 h-fit py-1 rounded-full flex flex-row w-fit gap-1 items-center border border-gray-400">
            <p>{tagName}</p>
            <button className="bg-gray-300 w-[16px] rounded-full flex items-center justify-center text-white text-sm leading-none" onClick={onClickDelete} disabled={disabled} style={{ pointerEvents: disabled ? 'none' : 'auto' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                    fill="currentColor" viewBox="0 0 24 24" >
                    <path d="m7.76 14.83-2.83 2.83 1.41 1.41 2.83-2.83 2.12-2.12.71-.71.71.71 1.41 1.42 3.54 3.53 1.41-1.41-3.53-3.54-1.42-1.41-.71-.71 5.66-5.66-1.41-1.41L12 10.59 6.34 4.93 4.93 6.34 10.59 12l-.71.71z"></path>
                </svg>
            </button>
        </div>
    )
}

export default MusicTag