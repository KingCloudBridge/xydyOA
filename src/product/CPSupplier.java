package product;

import java.util.Date;

public class CPSupplier implements java.io.Serializable {
    private static final long serialVersionUID = 1L;

    private Integer supplier_id;
    private String supplier_code;
    private String supplier_name;
    private String contact;
    private String phone;
    private String supply_type;
    private String address;
    private Integer status;
    private Date create_time;
    private String remark;

    // Getter/Setter
    public Integer getSupplier_id() { return supplier_id; }
    public void setSupplier_id(Integer supplier_id) { this.supplier_id = supplier_id; }
    public String getSupplier_code() { return supplier_code; }
    public void setSupplier_code(String supplier_code) { this.supplier_code = supplier_code; }
    public String getSupplier_name() { return supplier_name; }
    public void setSupplier_name(String supplier_name) { this.supplier_name = supplier_name; }
    public String getContact() { return contact; }
    public void setContact(String contact) { this.contact = contact; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getSupply_type() { return supply_type; }
    public void setSupply_type(String supply_type) { this.supply_type = supply_type; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public Integer getStatus() { return status; }
    public void setStatus(Integer status) { this.status = status; }
    public Date getCreate_time() { return create_time; }
    public void setCreate_time(Date create_time) { this.create_time = create_time; }
    public String getRemark() { return remark; }
    public void setRemark(String remark) { this.remark = remark; }
}