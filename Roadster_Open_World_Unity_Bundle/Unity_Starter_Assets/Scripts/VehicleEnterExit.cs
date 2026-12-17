using UnityEngine;

public class VehicleEnterExit : MonoBehaviour
{
    public GameObject playerOnFoot;
    public MonoBehaviour carController;
    public Transform exitPoint;
    public GameObject carCamera;
    public GameObject playerCamera;
    public float enterRange = 4.5f;

    private bool inCar = true;

    void Update()
    {
        if (!Input.GetKeyDown(KeyCode.F)) return;

        if (inCar)
        {
            inCar = false;
            playerOnFoot.transform.position = exitPoint.position;
            playerOnFoot.SetActive(true);
            if (carController) carController.enabled = false;
            if (carCamera) carCamera.SetActive(false);
            if (playerCamera) playerCamera.SetActive(true);
        }
        else if (Vector3.Distance(playerOnFoot.transform.position, transform.position) <= enterRange)
        {
            inCar = true;
            playerOnFoot.SetActive(false);
            if (carController) carController.enabled = true;
            if (playerCamera) playerCamera.SetActive(false);
            if (carCamera) carCamera.SetActive(true);
        }
    }
}
