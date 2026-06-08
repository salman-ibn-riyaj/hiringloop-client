import { getLoggedInRecruiterCompany } from "@/lib/api/companies"
import PostJobForm from "./PostJobForm"


const PostJobPage = async() => {
    const company = await getLoggedInRecruiterCompany()
    console.log(company, 'from PostJobPage')
  return (
    <div>
        <PostJobForm company={company}></PostJobForm>
    </div>
  )
}

export default PostJobPage