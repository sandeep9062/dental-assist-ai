import PageHeader from "../../_components/PageHeader";
import UserForm from "../../_components/UserForm";

export const metadata = { title: "Add user" };

const NewUserPage = () => (
  <>
    <PageHeader title="Add user" description="Create a new account." />
    <UserForm />
  </>
);

export default NewUserPage;
