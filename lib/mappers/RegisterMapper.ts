const mapRegisterData = (formData: any) => {
  return {
    first_name: formData.firstName,
    last_name: formData.lastName,
    email: formData.email,
    phone_number: formData.phoneNumber,
    password: formData.password,
    confirm_password: formData.confirm,
    // Backend expects this, so we provide a default or null if not yet uploaded
    profile_image: formData.profileImage || null,
  };
};

export default mapRegisterData;
