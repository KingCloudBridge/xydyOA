package product;
import java.util.Date;
import java.math.BigDecimal;

import org.codehaus.jackson.annotate.JsonIgnoreProperties;
@JsonIgnoreProperties(ignoreUnknown = true)
public class CPPurchaseApplyDetail {
    // 主键
    private Integer detail_id;
    // 关联采购申请主表ID
    private Integer apply_id;
    // 零件ID
    private Integer part_id;
    // 物料名称
    private String part_name;
    // 规格
    private String part_spec;
    // 型号
    private String part_model;
    // 单位
    private String unit;
    // 申请数量 decimal(12,2)
    private BigDecimal qty;
    // 单价 decimal(14,2)
    private BigDecimal unit_price;
    // 总价 decimal(14,2)
    private BigDecimal total_price;
    // 供应商ID
    private Integer supplier_id;
    // 供应商名称
    private String supplier_name;
    // 供应商联系方式
    private String supplier_contact;
    // 采购链接
    private String purchase_link;
    // 行备注
    private String remark;
    // 创建时间
    private Date create_time;
    // 更新时间
    private Date update_time;

    // ===================== Getter & Setter =====================
    public Integer getDetail_id() {
        return detail_id;
    }
    public void setDetail_id(Integer detail_id) {
        this.detail_id = detail_id;
    }

    public Integer getApply_id() {
        return apply_id;
    }
    public void setApply_id(Integer apply_id) {
        this.apply_id = apply_id;
    }

    public Integer getPart_id() {
        return part_id;
    }
    public void setPart_id(Integer part_id) {
        this.part_id = part_id;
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

    public String getPart_model() {
        return part_model;
    }
    public void setPart_model(String part_model) {
        this.part_model = part_model;
    }

    public String getUnit() {
        return unit;
    }
    public void setUnit(String unit) {
        this.unit = unit;
    }

    public BigDecimal getQty() {
        return qty;
    }
    public void setQty(BigDecimal qty) {
        this.qty = qty;
    }

    public BigDecimal getUnit_price() {
        return unit_price;
    }
    public void setUnit_price(BigDecimal unit_price) {
        this.unit_price = unit_price;
    }

    public BigDecimal getTotal_price() {
        return total_price;
    }
    public void setTotal_price(BigDecimal total_price) {
        this.total_price = total_price;
    }

    public Integer getSupplier_id() {
        return supplier_id;
    }
    public void setSupplier_id(Integer supplier_id) {
        this.supplier_id = supplier_id;
    }

    public String getSupplier_name() {
        return supplier_name;
    }
    public void setSupplier_name(String supplier_name) {
        this.supplier_name = supplier_name;
    }

    public String getSupplier_contact() {
        return supplier_contact;
    }
    public void setSupplier_contact(String supplier_contact) {
        this.supplier_contact = supplier_contact;
    }

    public String getPurchase_link() {
        return purchase_link;
    }
    public void setPurchase_link(String purchase_link) {
        this.purchase_link = purchase_link;
    }

    public String getRemark() {
        return remark;
    }
    public void setRemark(String remark) {
        this.remark = remark;
    }

    public Date getCreate_time() {
        return create_time;
    }
    public void setCreate_time(Date create_time) {
        this.create_time = create_time;
    }

    public Date getUpdate_time() {
        return update_time;
    }
    public void setUpdate_time(Date update_time) {
        this.update_time = update_time;
    }
}