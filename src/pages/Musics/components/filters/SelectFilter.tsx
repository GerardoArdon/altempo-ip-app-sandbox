import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Inputs, Buttons } from '@/components'
import { Languages, MusicalGenreTag, InstrumentsTag, CategoriesTag } from '../../../TalentHunter/hooks/useStudent'

// Extender CategoriesTag para incluir subcategories
interface CategoryWithSubcategories extends CategoriesTag {
    subcategories?: Array<{
        id: number
        name: string
    }>
}

interface SelectFilterProps {
    filter: string;
    languages?: Languages[]
    genders?: MusicalGenreTag[]
    instruments?: InstrumentsTag[];
    categories?: CategoryWithSubcategories[];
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
    setFilter: (text: string) => void
}

const SelectFilter = (props: SelectFilterProps) => {
    const { t } = useTranslation('common')
    const [text, setText] = useState<string>('')
    const [expandedCategories, setExpandedCategories] = useState<Set<number>>(new Set())

    const toggleCategoryExpansion = (categoryId: number) => {
        setExpandedCategories(prev => {
            const newSet = new Set(prev)
            if (newSet.has(categoryId)) {
                newSet.delete(categoryId)
            } else {
                newSet.add(categoryId)
            }
            return newSet
        })
    }

    type OptionItem = Languages | MusicalGenreTag | InstrumentsTag | CategoryWithSubcategories

    interface Option {
        key: string
        items: OptionItem[]
        filterArr: number[]
        setFilterArr: (list: number[]) => void
        label: string
    }

    const options: Option[] = [
        {
            key: 'gender',
            items: (props.genders || []) as OptionItem[],
            filterArr: props.filterGender,
            setFilterArr: props.setFilterGender,
            label: 'Género músical',
        },
        {
            key: 'language',
            items: (props.languages || []) as OptionItem[],
            filterArr: props.filterLanguages,
            setFilterArr: props.setFilterLanguages,
            label: 'Idioma',
        },
        {
            key: 'instrument',
            items: (props.instruments || []) as OptionItem[],
            filterArr: props.filterInstruments,
            setFilterArr: props.setFilterInstruments,
            label: 'Instrumento',
        },
        {
            key: 'category',
            items: (props.categories || []) as OptionItem[],
            filterArr: props.filterCategories,
            setFilterArr: props.setFilterCategories,
            label: 'Categoría',
        },
    ];

    const renderCategoryItem = (item: CategoryWithSubcategories, opt: Option) => {
        const hasSubcategories = item.subcategories && item.subcategories.length > 0
        const isExpanded = expandedCategories.has(item.id)
        const isCategoryChecked = props.filterServiceCategories.includes(item.id)

        return (
            <div key={item.id}>
                {/* Categoría principal */}
                <div className={`flex items-center hover:bg-gray-200 ${isCategoryChecked ? 'bg-gray-200' : 'bg-gray-100'}`}>
                    {/* Botón de expandir/colapsar */}
                    {hasSubcategories && (
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation()
                                toggleCategoryExpansion(item.id)
                            }}
                            className="p-1 hover:bg-gray-300 rounded focus:outline-none"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className={`icon icon-tabler icon-tabler-chevron-down transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="#4E535C"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                <path d="M6 9l6 6l6 -6" />
                            </svg>
                        </button>
                    )}
                    {!hasSubcategories && <div className="w-[28px]" />}

                    {/* Botón clickeable para toda la categoría */}
                    <button
                        type="button"
                        className="flex-1 flex items-center justify-between px-2 py-1 focus:outline-none"
                        onClick={() => {
                            let newArray: number[] = []
                            const isSelected = props.filterServiceCategories.includes(item.id)
                            if (isSelected) {
                                newArray = props.filterServiceCategories.filter(id => id !== item.id)
                            } else {
                                newArray = [...props.filterServiceCategories, item.id]
                            }
                            props.setFilterServiceCategories(newArray)
                        }}
                    >
                        <span className="text-sm font-medium select-none">{item.name}</span>
                        <Buttons.CheckboxButton
                            id={`category-${item.id}`}
                            checked={isCategoryChecked}
                            onChange={() => { }}
                            className="[&_input]:scale-75 pointer-events-none"
                        />
                    </button>
                </div>

                {/* Subcategorías (expandibles) */}
                {hasSubcategories && isExpanded && (
                    <div className="pl-6 bg-gray-50">
                        {item.subcategories?.map((subcategory: any) => {
                            const checked = opt.filterArr.includes(subcategory.id)
                            return (
                                <button
                                    key={subcategory.id}
                                    type="button"
                                    className={`select-none p-1 flex justify-between items-center py-2 w-full text-left focus:outline-none border-l-2 ${checked ? 'bg-gray-200 border-main-500' : 'bg-gray-50 border-gray-300'} hover:bg-gray-200`}
                                    onClick={() => {
                                        let newArray: number[] = []
                                        const data = opt.filterArr.find((val: number) => val === subcategory.id)
                                        if (data) {
                                            opt.filterArr.forEach((doc: number) => {
                                                if (doc !== data) {
                                                    newArray.push(doc)
                                                }
                                            })
                                        } else {
                                            newArray = opt.filterArr.map((i: number) => i)
                                            newArray.push(subcategory.id)
                                        }
                                        opt.setFilterArr(newArray)
                                    }}
                                >
                                    <span className="text-sm select-none pl-2">{subcategory.name}</span>
                                    <Buttons.CheckboxButton
                                        id={`subcategory-${subcategory.id}`}
                                        checked={checked}
                                        onChange={() => { }}
                                        className="[&_input]:scale-75 pointer-events-none"
                                    />
                                </button>
                            )
                        })}
                    </div>
                )}
            </div>
        )
    }

    const renderNormalItem = (item: any, opt: any) => {
        const checked = opt.filterArr.includes(item.id)
        return (
            <button
                key={item.id}
                type="button"
                className={`select-none p-1 flex justify-between items-center py-1 bg-gray-100 w-full text-left focus:outline-none ${checked ? 'bg-gray-200' : ''}`}
                onClick={() => {
                    let newArray: number[] = []
                    const data = opt.filterArr.find((val: number) => val === item.id)
                    if (data) {
                        opt.filterArr.forEach((doc: number) => {
                            if (doc !== data) {
                                newArray.push(doc)
                            }
                        })
                    } else {
                        newArray = opt.filterArr.map((i: number) => i)
                        newArray.push(item.id)
                    }
                    opt.setFilterArr(newArray)
                }}
            >
                <span className="text-sm select-none">{item.name}</span>
                <Buttons.CheckboxButton
                    id={opt.key}
                    checked={checked}
                    onChange={() => { }}
                    className="[&_input]:scale-75 pointer-events-none"
                />
            </button>
        )
    }

    return (
        <div>
            <div>
                <Inputs.Text
                    label="Buscar..."
                    name="name"
                    onChange={(e) => setText(e.currentTarget.value)}
                    value={text}
                    className=''
                />
            </div>
            <div className="max-h-[300px] overflow-y-auto select-none mt-2 rounded-t-md">
                {options.filter(opt => opt.key === props.filter).map(opt =>
                    opt.items.filter(item => {
                        if (text) {
                            const regex = new RegExp(text, 'i')
                            // Para categorías, buscar también en subcategorías
                            if (opt.key === 'category' && 'subcategories' in item && item.subcategories) {
                                const matchesName = regex.test(item.name)
                                const matchesSubcategory = item.subcategories.some((sub: any) => regex.test(sub.name))
                                return matchesName || matchesSubcategory
                            }
                            return regex.test(item.name)
                        } else {
                            return true
                        }
                    }).map(item => {
                        // Renderizado especial para categorías con subcategorías
                        if (opt.key === 'category') {
                            return renderCategoryItem(item as CategoryWithSubcategories, opt)
                        }
                        // Renderizado normal para otros filtros
                        return renderNormalItem(item, opt)
                    })
                )}
            </div>
            <div>
                <Buttons.DefaultButton className='text-dark !py-1 mt-2' onClick={() => props.setFilter('')}>
                    {t('buttons.back')}
                </Buttons.DefaultButton>
            </div>
        </div>
    )
}

export default SelectFilter
