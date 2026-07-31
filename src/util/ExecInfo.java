package util;

public class ExecInfo {
  private int retVal;
  private String retDesc;
  
  public ExecInfo() {
	super();
	this.retVal = 0;
	this.retDesc = "";	
}

public ExecInfo(int retVal, String retDesc) {
		super();
		this.retVal = retVal;
		this.retDesc = retDesc;
 }
  
public int getRetVal() {
	return retVal;
}
public void setRetVal(int retVal) {
	this.retVal = retVal;
}
public String getRetDesc() {
	return retDesc;
}
public void setRetDesc(String retDesc) {
	this.retDesc = retDesc;
}
  
}
