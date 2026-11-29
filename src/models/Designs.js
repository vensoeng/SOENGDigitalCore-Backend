class Desing {
  constructor(
    id,
    status,
    pin_num,
    user_id,
    cat_id,
    main_ti,
    main_title_kh,
    title,
    title_kh,
    des,
    des_kh,
    detail,
    detail_kh,
    img,
    list_img,
    tags,
    tags_kh,
    share_count,
    view_count,
    created_at = new Date(),
    updated_at = new Date()
  ) {
    this.id = id;
    this.status = status;
    this.pin_num = pin_num;
    this.user_id = user_id;
    this.cat_id = cat_id;
    this.main_ti = main_ti;
    this.main_title_kh = main_title_kh;
    this.title = title;
    this.title_kh = title_kh;
    this.des = des;
    this.des_kh = des_kh;
    this.detail = detail;
    this.detail_kh = detail_kh;
    this.img = img;
    this.list_img = list_img;
    this.tags = tags;
    this.tags_kh = tags_kh;
    this.share_count = share_count;
    this.view_count = view_count;
    this.created_at = created_at;
    this.updated_at = updated_at;
  }
}

module.exports = Desing;
