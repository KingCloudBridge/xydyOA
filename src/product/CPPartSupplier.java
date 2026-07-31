package product;

import java.io.Serializable;
import java.util.Date;

/**
 * 零件-供应商关联实体
 * 对应表：zd_cp_part_supplier
 */
public class CPPartSupplier implements Serializable {
    private static final long serialVersionUID = 1L;

    // 关联表主键
    private Integer ps_id;
    // 零件ID
    private Integer part_id;
    // 供应商ID
    private Integer supplier_id;
    // 供应商信息（联表查询带出）
    private String supplier_code;
    private String supplier_name;
    // 采购相关
    private Double purchase_price;
    private String purchase_link;
    private Integer supply_type;
    private Integer is_default;
    private Integer status;
    private Date create_time;
    private String remark;

    // Getter & Setter
    public Integer getPs_id() {
        return ps_id;
    }
    public void setPs_id(Integer ps_id) {
        this.ps_id = ps_id;
    }
    public Integer getPart_id() {
        return part_id;
    }
    public void setPart_id(Integer part_id) {
        this.part_id = part_id;
    }
    public Integer getSupplier_id() {
        return supplier_id;
    }
    public void setSupplier_id(Integer supplier_id) {
        this.supplier_id = supplier_id;
    }
    public String getSupplier_code() {
        return supplier_code;
    }
    public void setSupplier_code(String supplier_code) {
        this.supplier_code = supplier_code;
    }
    public String getSupplier_name() {
        return supplier_name;
    }
    public void setSupplier_name(String supplier_name) {
        this.supplier_name = supplier_name;
    }
    public Double getPurchase_price() {
        return purchase_price;
    }
    public void setPurchase_price(Double purchase_price) {
        this.purchase_price = purchase_price;
    }
    public String getPurchase_link() {
        return purchase_link;
    }
    public void setPurchase_link(String purchase_link) {
        this.purchase_link = purchase_link;
    }
    public Integer getSupply_type() {
        return supply_type;
    }
    public void setSupply_type(Integer supply_type) {
        this.supply_type = supply_type;
    }
    public Integer getIs_default() {
        return is_default;
    }
    public void setIs_default(Integer is_default) {
        this.is_default = is_default;
    }
    public Integer getStatus() {
        return status;
    }
    public void setStatus(Integer status) {
        this.status = status;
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