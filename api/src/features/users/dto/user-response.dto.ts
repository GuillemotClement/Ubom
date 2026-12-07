export class UserResponseDto {
  id: number;
  username: string;
  email: string;

  static from(user: {
    id: number;
    username: string;
    email: string;
  }): UserResponseDto {
    return { id: user.id, username: user.username, email: user.email };
  }
}
