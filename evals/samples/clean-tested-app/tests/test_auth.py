from app.auth import check_password


def test_wrong_password_fails():
    class User:
        password_hash = "x"

    assert not check_password(User(), "y")
