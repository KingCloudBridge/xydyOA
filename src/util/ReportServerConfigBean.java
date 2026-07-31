package util;

public class ReportServerConfigBean {
	private String  host;
    private Integer port;
    private String  rsuser;
    private String  rspassword;
    
    public String getHost() {
		return host;
	}
	public void setHost(String host) {
		this.host = host;
	}
	public Integer getPort() {
		return port;
	}
	public void setPort(Integer port) {
		this.port = port;
	}
	public String getRsuser() {
		return rsuser;
	}
	public void setRsuser(String rsuser) {
		this.rsuser = rsuser;
	}
	public String getRspassword() {
		return rspassword;
	}
	public void setRspassword(String rspassword) {
		this.rspassword = rspassword;
	}
	
}
