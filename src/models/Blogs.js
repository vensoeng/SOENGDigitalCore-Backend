
class Blog {
    constructor(
        id,
        user_id,
        status,
        title,
        title_kh,
        des,
        des_kh,
        detail,
        detail_kh,
        main_hastag,
        main_hastag_kh,
        hastag,
        hastag_kh,
        img,
        file,
        created_at = new Date(),
        updated_at = new Date()
    ) {
        this.id = id
        this.user_id = user_id
        this.status = status,
        this.title = title,
        this.title_kh = title_kh,
        this.des = des,
        this.des_kh = des_kh,
        this.detail = detail,
        this.detail_kh = detail_kh,
        this.main_hastag = main_hastag,
        this.main_hastag_kh = main_hastag_kh,
        this.hastag = hastag,
        this.hastag_kh = hastag_kh,
        this.img = img,
        this.file = file,
        this.created_at = created_at,
        this.updated_at = updated_at
    }
}

module.exports = Blog;