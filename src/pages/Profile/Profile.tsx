import { CommonPageProps } from "@/types"
import MusicianProfile from "./MusicianProfile"
import { useAuthStore } from "@/store/authStore"
import { AccountTypes } from "@/enums/accountTypes.enum";
import TalentHunterProfile from "./TalentHunterProfile";

const Profile: React.FC<CommonPageProps> = () => {
  // Proxy component for checking if current user is a musician or a client
  const { user } = useAuthStore();
  return (
    <>
      {user?.accountType === AccountTypes.MUSICIAN ? (
        <MusicianProfile />
      ) : (
        <TalentHunterProfile />
      )}
    </>
  )
}

export default Profile
