import { getMusicianExperience } from '@/utils/profileUtils';
import Pill from './Pill';

const YearsOfExperiencePill = ({ yearsOfExperience }: { yearsOfExperience: number }) => {
    let descriptionBadge: string = getMusicianExperience(yearsOfExperience)

    return (
        <Pill name={descriptionBadge} />
    )
}

export default YearsOfExperiencePill;
