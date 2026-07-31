package material;

import org.codehaus.jackson.annotate.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown=true)
public class ShipPdf implements java.io.Serializable
{
	private static final long	serialVersionUID	= 1L;
	
	private Integer ship_id;
	private Integer serial_no;

	private String file_name;

	public Integer getShip_id()
	{
		return ship_id;
	}

	public void setShip_id(Integer shipId)
	{
		ship_id = shipId;
	}

	public Integer getSerial_no()
	{
		return serial_no;
	}

	public void setSerial_no(Integer serialNo)
	{
		serial_no = serialNo;
	}

	public String getFile_name()
	{
		return file_name;
	}

	public void setFile_name(String fileName)
	{
		file_name = fileName;
	}
	
}
