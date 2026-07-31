package product;

import java.math.BigDecimal;
import java.util.Date;

/**
 * 库存台账明细
 */
public class CPStockAcctDetail {
    
    private Integer acct_id;          // 主键ID
    private Integer part_id;          // 零件ID
    private String acct_type;         // 账务类型（入库/出库）
    private BigDecimal acct_qty;      // 数量
    private String order_no;          // 订单号
    private String voucher_no;        // 单据号
    private Integer supplier_id;      // 供应商ID
    private String supplier_name;     // 供应商名称
    private String warehouse;         // 仓库
    private String operate_user;      // 操作人
    private Date operate_time;        // 操作时间
    private String remark;            // 备注
    private String sn_code;

    // ========== Getter/Setter ==========
    public Integer getAcct_id() {
        return acct_id;
    }
    public void setAcct_id(Integer acct_id) {
        this.acct_id = acct_id;
    }
    public Integer getPart_id() {
        return part_id;
    }
    public void setPart_id(Integer part_id) {
        this.part_id = part_id;
    }
    public String getAcct_type() {
        return acct_type;
    }
    public void setAcct_type(String acct_type) {
        this.acct_type = acct_type;
    }
    public BigDecimal getAcct_qty() {
        return acct_qty;
    }
    public void setAcct_qty(BigDecimal acct_qty) {
        this.acct_qty = acct_qty;
    }
    public String getOrder_no() {
        return order_no;
    }
    public void setOrder_no(String order_no) {
        this.order_no = order_no;
    }
    public String getVoucher_no() {
        return voucher_no;
    }
    public void setVoucher_no(String voucher_no) {
        this.voucher_no = voucher_no;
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
    public String getWarehouse() {
        return warehouse;
    }
    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }
    public String getOperate_user() {
        return operate_user;
    }
    public void setOperate_user(String operate_user) {
        this.operate_user = operate_user;
    }
    public Date getOperate_time() {
        return operate_time;
    }
    public void setOperate_time(Date operate_time) {
        this.operate_time = operate_time;
    }
    public String getRemark() {
        return remark;
    }
    public void setRemark(String remark) {
        this.remark = remark;
    }
    public String getSn_code() {
        return sn_code;
    }
    public void setSn_code(String sn_code) {
        this.sn_code = sn_code;
    }
}