package action;

import org.apache.log4j.Logger;
import com.opensymphony.xwork2.ActionSupport;
import util.ReportServerConfigBean;

public class ReportServerAction extends ActionSupport {
	static Logger logger = Logger.getLogger(ReportServerAction.class.getName());
	private static final long serialVersionUID = 1L;
	
	private ReportServerConfigBean rscfg;
	private String success=SUCCESS;
	private String reportServerConfig;
    /*
	public ReportServerConfigBean getRscfg() {
		return rscfg;
	}
    */
	public void setRscfg(ReportServerConfigBean rscfg) {
		this.rscfg = rscfg;
	}

	public String getReportServerConfig() {
		return reportServerConfig;
	}


	public void setReportServerConfig(String reportServerConfig) {
		this.reportServerConfig = reportServerConfig;
	}


	public String getSuccess() {
		return success;
	}


	public void setSuccess(String success) {
		this.success = success;
	}


	public String GetReportServerConfigBean() throws Exception {
		this.success = SUCCESS;
		String rsinfo="";		
		if(rscfg!=null){
			rsinfo = "{\"host\":\"" + rscfg.getHost().toString()+"\", \"port\":\"" + rscfg.getPort().toString() + "\", \"rsuser\":\"" + rscfg.getRsuser() +  "\", \"rspassward\":\"" + rscfg.getRspassword() + "\"}";	      	     
		}
		else {
		    rsinfo = "{\"host\":\"127.0.0.1\", \"port\":\"9980\", \"rsuser\":\"rsuser\", \"rspassward\":\"rsuser\"}";  
		}
		logger.info("报表服务器配置：" + rsinfo);
		this.setReportServerConfig(rsinfo);	    
	    return this.success;
	}
}
