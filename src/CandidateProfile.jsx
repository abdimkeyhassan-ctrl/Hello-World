export const CandidateProfile = () => {
    const name = "Abdi Hassan";
    const role = "Web Developer";
    const yearsOfExperience = 5;
    const isAvailable = true;

  return (
    <>
    <h2>{name}</h2>
    <p>{role} with {yearsOfExperience} years of experience</p>
    <p>started: {2026 - yearsOfExperience}</p>
    <p>status: {isAvailable ? "availableForHire" : "not available"}</p>
    <p>contact: {name.toLocaleLowerCase().replace(" ", ".")}@gmail.com</p>
    </>
  )
}
