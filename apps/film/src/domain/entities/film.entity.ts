export class Film {
  constructor(
    public id: number,
    public title: string,
    public synopsis: string,
    public director: string,
    public duration: number,
    public releaseDate: Date,
    public createdAt: Date,
    public updatedAt: Date,
  ) {}
}