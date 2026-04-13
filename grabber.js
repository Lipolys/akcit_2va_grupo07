      AFRAME.registerComponent('grab-objects', {
        schema: { radius: { default: 0.2 } },

        init: function () {
          this.grabbed = null;
          this.originalParent = null;

          this.onGrabStart = this.onGrabStart.bind(this);
          this.onGrabEnd = this.onGrabEnd.bind(this);

          // Eventos disparados pelos controles do Quest
          this.el.addEventListener('triggerdown', this.onGrabStart);
          this.el.addEventListener('gripdown', this.onGrabStart);
          this.el.addEventListener('triggerup', this.onGrabEnd);
          this.el.addEventListener('gripup', this.onGrabEnd);
        },

        onGrabStart: function () {
          if (this.grabbed) return;

          const handPos = new THREE.Vector3();
          this.el.object3D.getWorldPosition(handPos);

          const grabbables = document.querySelectorAll('.grabbable');
          let closest = null;
          let minDist = this.data.radius;

          grabbables.forEach((obj) => {
            const objPos = new THREE.Vector3();
            obj.object3D.getWorldPosition(objPos);
            const dist = handPos.distanceTo(objPos);
            if (dist < minDist) {
              minDist = dist;
              closest = obj;
            }
          });

          if (closest) {
            this.grabbed = closest;
            // Reparenta o objeto para a mão preservando posição mundial
            this.el.object3D.attach(closest.object3D);
          }
        },

        onGrabEnd: function () {
          if (!this.grabbed) return;
          // Devolve o objeto para a cena preservando posição mundial
          this.el.sceneEl.object3D.attach(this.grabbed.object3D);
          this.grabbed = null;
        }
      });