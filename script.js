function openModal(event) {
            if (event) event.preventDefault();
            document.getElementById('applyModal').style.display = 'flex';
        }

        function closeModal() {
            document.getElementById('applyModal').style.display = 'none';
        }

        // Close modal if user clicks outside of the modal content
        window.onclick = function (event) {
            var modal = document.getElementById('applyModal');
            if (event.target === modal) {
                closeModal();
            }
        }
