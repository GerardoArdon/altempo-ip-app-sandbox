import { useState, useRef, useEffect } from 'react'
import { Buttons } from '@/components'
import SelectFilter from './SelectFilter'
import SelectDynamicFilter from './SelectDynamicFilter'
import { Languages, MusicalGenreTag, InstrumentsTag, CategoriesTag } from '../../../TalentHunter/hooks/useStudent'

interface FilterMusicProp {
    languages: Languages[]
    genders: MusicalGenreTag[]
    instruments: InstrumentsTag[];
    categories: CategoriesTag[];
    filterLanguages: number[]
    filterGender: number[]
    filterInstruments: number[]
    filterServiceCategories: number[]
    filterCategories: number[]
    setFilterLanguages: (list: number[]) => void
    setFilterGender: (list: number[]) => void
    setFilterInstruments: (list: number[]) => void
    setFilterServiceCategories: (list: number[]) => void
    setFilterCategories: (list: number[]) => void
}

const FilterMusics = (props: FilterMusicProp) => {
    const [open, setOpen] = useState(false)
    const popoverRef = useRef<HTMLDivElement | null>(null)
    const containerRef = useRef<HTMLDivElement | null>(null)
    const [filter, setFilter] = useState('')
    const leaveTimeout = useRef<NodeJS.Timeout | null>(null)

    // Handler for mouse leave with delay
    const handleMouseLeave = () => {
        leaveTimeout.current = setTimeout(() => {
            setOpen(false);
            setFilter('');
        }, 1000);
    };

    // Handler for mouse enter to cancel close
    const handleMouseEnter = () => {
        if (leaveTimeout.current) {
            clearTimeout(leaveTimeout.current);
            leaveTimeout.current = null;
        }
    };

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                popoverRef.current &&
                !popoverRef.current.contains(event.target as Node) &&
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                setOpen(false)
                setFilter('')
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    return (
        <div
            ref={containerRef}
            className="relative"
            onMouseLeave={handleMouseLeave}
            onMouseEnter={handleMouseEnter}
        >
            <div
                onClick={() => {
                    setOpen(!open)
                }}
                className="w-full mt-1 mb-2"
            >
                <Buttons.OutlineButton
                    className="!border-[1px] !border-[#B4BAC5] w-9 h-9 flex items-center justify-center p-0"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-filter" width="22" height="22" viewBox="0 0 24 24" strokeWidth="2" stroke="#4E535C" fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M5.5 5h13a1 1 0 0 1 .8 1.6l-4.8 6.4a2 2 0 0 0 -.4 1.2v3.8a1 1 0 0 1 -1.5 .87l-2 -1.2a1 1 0 0 1 -.5 -.87v-2.6a2 2 0 0 0 -.4 -1.2l-4.8 -6.4a1 1 0 0 1 .8 -1.6z" />
                    </svg>
                </Buttons.OutlineButton>
            </div>
            {/* Mobile: stack popovers, Desktop: absolute overlays */}
            <div className="absolute flex flex-col md:block mt-2 sm:mt-0">
                {open && (
                    <div
                        ref={popoverRef}
                        className="p-2 border border-gray-300 bg-white rounded-lg shadow-lg z-10 w-[300px] static md:absolute md:top-full md:left-0"
                    >
                        <SelectDynamicFilter
                            setFilter={setFilter}
                            filterGender={props.filterGender}
                            filterLanguages={props.filterLanguages}
                            filterInstruments={props.filterInstruments}
                            filterServiceCategories={props.filterServiceCategories}
                            filterCategories={props.filterCategories}
                        />
                    </div>
                )}
                {open && filter && (
                    <div
                        className="p-2 border border-gray-300 bg-white rounded-lg shadow-lg z-20 w-[320px] min-w-[220px] max-w-[400px] static md:absolute md:left-[300px] md:top-full md:mt-0"
                    >
                        <SelectFilter
                            filter={filter}
                            filterGender={props.filterGender}
                            filterLanguages={props.filterLanguages}
                            filterInstruments={props.filterInstruments}
                            filterServiceCategories={props.filterServiceCategories}
                            filterCategories={props.filterCategories}
                            genders={props.genders}
                            instruments={props.instruments}
                            categories={props.categories}
                            languages={props.languages}
                            setFilterGender={props.setFilterGender}
                            setFilterLanguages={props.setFilterLanguages}
                            setFilter={setFilter}
                            setFilterInstruments={props.setFilterInstruments}
                            setFilterServiceCategories={props.setFilterServiceCategories}
                            setFilterCategories={props.setFilterCategories}
                        />
                    </div>
                )}
            </div>
        </div>
    )
}

export default FilterMusics
