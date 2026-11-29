class Project {
  constructor(
    id,
    status,
    user_id,
    service_id,
    title,
    title_kh,
    des,
    des_kh,
    img,
    tags,
    tags_kh,
    link,
    ifram,
    view_count,
    created_at = new Date(),
    updated_at = new Date()
  ) {
    this.id = id;
    this.status = status;
    this.user_id = user_id;
    this.service_id = service_id;
    this.main_ti = main_ti;
    this.title = title;
    this.title_kh = title_kh;
    this.des = des;
    this.des_kh = des_kh;
    this.detail = detail;
    this.img = img;
    this.tags = tags;
    this.tags_kh = tags_kh;
    this.link = link;
    this.ifram = ifram;
    this.view_count = view_count;
    this.created_at = created_at;
    this.updated_at = updated_at;
  }
}

module.exports = Project;
