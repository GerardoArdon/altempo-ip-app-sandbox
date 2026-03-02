interface SelectDynamicFilterProp {
    setFilter: (text: string) => void
    filterLanguages: number[]
    filterGender: number[]
    filterInstruments: number[]
    filterServiceCategories: number[]
    filterCategories: number[]
}

const SelectDynamicFilter = (props: SelectDynamicFilterProp) => {

    const options = [
        {
            key: 'gender',
            label: 'Género músical',
        }, {
            key: 'language',
            label: 'Idioma',
        },
        {
            key: 'instrument',
            label: 'Instrumento',
        },
        {
            key: 'category',
            label: 'Categoría',
        }
    ]
    const handleAction = (key: string) => () => {
        props.setFilter(key)
    }

    return (
        <div className="w-full">
            {options.map(option => (
                <div
                    key={option.key}
                    onClick={handleAction(option.key)}
                    onMouseOver={handleAction(option.key)}
                    className="select-none flex justify-between p-1 cursor-pointer rounded transition-colors hover:bg-gray-100"
                >
                    <p>{option.label}</p>
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-chevron-right" width="20" height="20" viewBox="0 0 24 24" strokeWidth="2" stroke="#4E535C" fill="none" strokeLinecap="round" strokeLinejoin="round">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M9 6l6 6l-6 6" />
                        </svg>
                    </span>
                </div>
            ))}
        </div>
    )
}

export default SelectDynamicFilter
