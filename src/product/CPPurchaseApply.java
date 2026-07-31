package product;
import java.util.Date;


public class CPPurchaseApply {
    private Integer apply_id;
    private String apply_no;
    private String project_name;
    private String project_model;  
    private Integer project_qty;  
    private Integer contract_type;
    private Integer pay_type;
    private String apply_emp_id;
    private String apply_emp_name;
    private String apply_date;
    private String approve_emp_id;
    private String approve_emp_name;
    private String approve_time;
    private String pay_emp_id;
    private String pay_emp_name;
    private String pay_time;
    private Integer apply_status;
    private String attachment_url;
    private String remark;
    private Date create_time;
    private Date update_time;

    // getter setter
    public Integer getApply_id() {return apply_id;}
    public void setApply_id(Integer apply_id) {this.apply_id = apply_id;}

    public String getApply_no() {return apply_no;}
    public void setApply_no(String apply_no) {this.apply_no = apply_no;}

    public String getProject_name() {return project_name;}
    public void setProject_name(String project_name) {this.project_name = project_name;}

    public Integer getContract_type() {return contract_type;}
    public void setContract_type(Integer contract_type) {this.contract_type = contract_type;}

    public Integer getPay_type() {return pay_type;}
    public void setPay_type(Integer pay_type) {this.pay_type = pay_type;}

    public String getApply_emp_id() {return apply_emp_id;}
    public void setApply_emp_id(String apply_emp_id) {this.apply_emp_id = apply_emp_id;}

    public String getApply_emp_name() {return apply_emp_name;}
    public void setApply_emp_name(String apply_emp_name) {this.apply_emp_name = apply_emp_name;}

    public String getApply_date() {return apply_date;}
    public void setApply_date(String apply_date) {this.apply_date = apply_date;}

    // 修复：参数改为 String
    public String getApprove_emp_id() {return approve_emp_id;}
    public void setApprove_emp_id(String approve_emp_id) {this.approve_emp_id = approve_emp_id;}

    public String getApprove_emp_name() {return approve_emp_name;}
    public void setApprove_emp_name(String approve_emp_name) {this.approve_emp_name = approve_emp_name;}

    public String getApprove_time() {return approve_time;}
    public void setApprove_time(String approve_time) {this.approve_time = approve_time;}

    // 修复：参数改为 String
    public String getPay_emp_id() {return pay_emp_id;}
    public void setPay_emp_id(String pay_emp_id) {this.pay_emp_id = pay_emp_id;}

    public String getPay_emp_name() {return pay_emp_name;}
    public void setPay_emp_name(String pay_emp_name) {this.pay_emp_name = pay_emp_name;}

    public String getPay_time() {return pay_time;}
    public void setPay_time(String pay_time) {this.pay_time = pay_time;}

    public Integer getApply_status() {return apply_status;}
    public void setApply_status(Integer apply_status) {this.apply_status = apply_status;}

    public String getAttachment_url() {return attachment_url;}
    public void setAttachment_url(String attachment_url) {this.attachment_url = attachment_url;}

    public String getRemark() {return remark;}
    public void setRemark(String remark) {this.remark = remark;}

    public Date getCreate_time() {return create_time;}
    public void setCreate_time(Date create_time) {this.create_time = create_time;}

    public Date getUpdate_time() {return update_time;}
    public void setUpdate_time(Date update_time) {this.update_time = update_time;}
    public String getProject_model() {
        return project_model;
    }
    public void setProject_model(String project_model) {
        this.project_model = project_model;
    }
    public Integer getProject_qty() {
        return project_qty;
    }
    public void setProject_qty(Integer project_qty) {
        this.project_qty = project_qty;
    }
}