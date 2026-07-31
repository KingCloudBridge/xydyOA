package product;

/**
 * 设备整机出库明细
 */
public class CPDeviceOrderDetail {
    
    private Integer item_id;
    private Integer order_id;
    private Integer part_id;
    private String part_code;
    private String part_name;
    private String part_spec;
    private String unit;
    private Integer out_qty;
    private String remark;

    // ========== Getter/Setter ==========
    public Integer getItem_id() {
        return item_id;
    }
    public void setItem_id(Integer item_id) {
        this.item_id = item_id;
    }
    public Integer getOrder_id() {
        return order_id;
    }
    public void setOrder_id(Integer order_id) {
        this.order_id = order_id;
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
    public String getUnit() {
        return unit;
    }
    public void setUnit(String unit) {
        this.unit = unit;
    }
    public Integer getOut_qty() {
        return out_qty;
    }
    public void setOut_qty(Integer out_qty) {
        this.out_qty = out_qty;
    }
    public String getRemark() {
        return remark;
    }
    public void setRemark(String remark) {
        this.remark = remark;
    }
}