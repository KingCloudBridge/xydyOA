package product;

import java.util.Date;

/**
 * 设备整机出库单
 */
public class CPDeviceOrder {
    
    private Integer order_id;
    private String order_no;
    private String product_code;
    private String product_name;
    private String product_spec;
    private String device_sn;
    private Integer order_qty;
    private String project_name;
    private String dept_name;
    private String receiver;
    private Date receiver_time;
    private String order_type;
    private String opt_emp;
    private String confirm_emp;
    private Date confirm_date;
    private String confirm_flag;
    private String remark;
    private Date create_time;
    private Date update_time;

    // ========== Getter/Setter ==========
    public Integer getOrder_id() {
        return order_id;
    }
    public void setOrder_id(Integer order_id) {
        this.order_id = order_id;
    }
    public String getOrder_no() {
        return order_no;
    }
    public void setOrder_no(String order_no) {
        this.order_no = order_no;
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
    public String getProduct_spec() {
        return product_spec;
    }
    public void setProduct_spec(String product_spec) {
        this.product_spec = product_spec;
    }
    public String getDevice_sn() {
        return device_sn;
    }
    public void setDevice_sn(String device_sn) {
        this.device_sn = device_sn;
    }
    public Integer getOrder_qty() {
        return order_qty;
    }
    public void setOrder_qty(Integer order_qty) {
        this.order_qty = order_qty;
    }
    public String getProject_name() {
        return project_name;
    }
    public void setProject_name(String project_name) {
        this.project_name = project_name;
    }
    public String getDept_name() {
        return dept_name;
    }
    public void setDept_name(String dept_name) {
        this.dept_name = dept_name;
    }
    public String getReceiver() {
        return receiver;
    }
    public void setReceiver(String receiver) {
        this.receiver = receiver;
    }
    public Date getReceiver_time() {
        return receiver_time;
    }
    public void setReceiver_time(Date receiver_time) {
        this.receiver_time = receiver_time;
    }
    public String getOrder_type() {
        return order_type;
    }
    public void setOrder_type(String order_type) {
        this.order_type = order_type;
    }
    public String getOpt_emp() {
        return opt_emp;
    }
    public void setOpt_emp(String opt_emp) {
        this.opt_emp = opt_emp;
    }
    public String getConfirm_emp() {
        return confirm_emp;
    }
    public void setConfirm_emp(String confirm_emp) {
        this.confirm_emp = confirm_emp;
    }
    public Date getConfirm_date() {
        return confirm_date;
    }
    public void setConfirm_date(Date confirm_date) {
        this.confirm_date = confirm_date;
    }
    public String getConfirm_flag() {
        return confirm_flag;
    }
    public void setConfirm_flag(String confirm_flag) {
        this.confirm_flag = confirm_flag;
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