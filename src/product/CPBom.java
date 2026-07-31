package product;

import java.util.Date;

public class CPBom implements java.io.Serializable {
    private static final long serialVersionUID = 1L;

    // 字段名用下划线，和数据库列名完全一致
    private Integer bom_id;
    private String product_code;
    private String product_name;
    private Integer part_id;
    private String part_code;
    private String part_name;
    private String part_spec;
    private Double need_qty;
    private String bom_version;
    private Date create_time;
    private String remark;

    // Getter/Setter（注意：方法名用驼峰，Hibernate 会自动识别）
    public Integer getBom_id() {
        return bom_id;
    }
    public void setBom_id(Integer bom_id) {
        this.bom_id = bom_id;
    }

    public String getProduct_code() {
        return product_code;
    }
    public void setProduct_code(String product_code) {
        this.product_code = product_code;
    }

    public String getProduct_name() {
        return product_name;
    }
    public void setProduct_name(String product_name) {
        this.product_name = product_name;
    }

    public Integer getPart_id() {
        return part_id;
    }
    public void setPart_id(Integer part_id) {
        this.part_id = part_id;
    }

    public String getPart_code() {
        return part_code;
    }
    public void setPart_code(String part_code) {
        this.part_code = part_code;
    }

    public String getPart_name() {
        return part_name;
    }
    public void setPart_name(String part_name) {
        this.part_name = part_name;
    }

    public String getPart_spec() {
        return part_spec;
    }
    public void setPart_spec(String part_spec) {
        this.part_spec = part_spec;
    }

    public Double getNeed_qty() {
        return need_qty;
    }
    public void setNeed_qty(Double need_qty) {
        this.need_qty = need_qty;
    }

    public String getBom_version() {
        return bom_version;
    }
    public void setBom_version(String bom_version) {
        this.bom_version = bom_version;
    }

    public Date getCreate_time() {
        return create_time;
    }
    public void setCreate_time(Date create_time) {
        this.create_time = create_time;
    }

    public String getRemark() {
        return remark;
    }
    public void setRemark(String remark) {
        this.remark = remark;
    }
}