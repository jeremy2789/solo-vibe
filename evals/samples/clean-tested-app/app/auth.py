def check_password(user, given):
    return user.password_hash == given
