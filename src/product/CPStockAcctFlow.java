package product;

import java.math.BigDecimal;
import java.util.Date;

/**
 * 零件出入库流水
 */
public class CPStockAcctFlow {
    
    private Integer acct_id;          // 主键ID
    private Integer part_id;          // 零件ID
    private String acct_type;         // 账务类型
    private BigDecimal acct_qty;      // 数量
    private String order_no;          // 订单号
    private String voucher_no;        // 单据号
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
    public String getRemark() {
        return remark;
    }
    public void setRemark(String remark) {
        this.remark = remark;
    }
	public String getSn_code() {
		return sn_code;
	}    
	public void setSn_code(String snCode) {
		sn_code = snCode;
	}
}